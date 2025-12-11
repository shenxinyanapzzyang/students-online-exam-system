package com.senxinyan.controller;

import com.senxinyan.entity.User;
import com.senxinyan.dto.ApiResponse;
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
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private UserService userService;

    @GetMapping
    public ApiResponse<?> getStudents(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            HttpSession session) {
        try {
            // 验证当前用户是否为教师
            User currentUser = (User) session.getAttribute("user");
            if (currentUser == null || currentUser.getRole() != User.Role.TEACHER) {
                return ApiResponse.error("没有权限执行此操作");
            }

            // 创建分页请求
            Pageable pageable = PageRequest.of(page - 1, size);
            
            Page<User> studentsPage;
            if (keyword != null && !keyword.isEmpty()) {
                // 根据角色和关键词查找学生
                studentsPage = userService.findByRoleAndKeyword(User.Role.STUDENT, keyword, pageable);
            } else {
                // 根据角色查找学生
                studentsPage = userService.findByRole(User.Role.STUDENT, pageable);
            }
            
            // 构建响应数据
            Map<String, Object> result = new HashMap<>();
            result.put("content", studentsPage.getContent());
            result.put("totalPages", studentsPage.getTotalPages());
            result.put("totalElements", studentsPage.getTotalElements());
            result.put("currentPage", page);
            
            return ApiResponse.success("获取学生列表成功", result);
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ApiResponse<?> deleteStudent(@PathVariable Long id, HttpSession session) {
        try {
            // 验证当前用户是否为教师
            User currentUser = (User) session.getAttribute("user");
            if (currentUser == null || currentUser.getRole() != User.Role.TEACHER) {
                return ApiResponse.error("没有权限执行此操作");
            }

            // 删除学生
            userService.deleteById(id);
            return ApiResponse.success("删除学生成功");
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }
}
