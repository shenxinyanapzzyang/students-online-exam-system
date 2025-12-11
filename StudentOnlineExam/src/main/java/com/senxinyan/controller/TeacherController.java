package com.senxinyan.controller;

import com.senxinyan.entity.User;
import com.senxinyan.dto.ApiResponse;
import com.senxinyan.dto.RegisterRequest;
import com.senxinyan.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/teachers")
public class TeacherController {

    @Autowired
    private UserService userService;

    @PostMapping
    public ApiResponse<?> addTeacher(@RequestBody RegisterRequest request, HttpSession session) {
        try {
            // 验证当前用户是否为教师
            User currentUser = (User) session.getAttribute("user");
            if (currentUser == null || currentUser.getRole() != User.Role.TEACHER) {
                return ApiResponse.error("没有权限执行此操作");
            }

            // 设置角色为教师
            request.setRole(User.Role.TEACHER);
            
            // 注册教师用户
            User teacher = userService.register(request);
            return ApiResponse.success("教师添加成功", teacher);
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }

    @GetMapping
    public ApiResponse<?> getTeachers(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            HttpSession session) {
        try {
            // 验证当前用户是否为教师
            User currentUser = (User) session.getAttribute("user");
            if (currentUser == null || currentUser.getRole() != User.Role.TEACHER) {
                return ApiResponse.error("没有权限执行此操作");
            }

            // 创建分页请求
            Pageable pageable = PageRequest.of(page - 1, size);
            
            // 根据角色查找教师
            Page<User> teachersPage = userService.findByRole(User.Role.TEACHER, pageable);
            
            // 构建响应数据
            Map<String, Object> result = new HashMap<>();
            result.put("content", teachersPage.getContent());
            result.put("totalPages", teachersPage.getTotalPages());
            result.put("totalElements", teachersPage.getTotalElements());
            result.put("currentPage", page);
            
            return ApiResponse.success("获取教师列表成功", result);
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }
}
