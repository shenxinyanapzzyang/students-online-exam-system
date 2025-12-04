package com.senxinyan.controller;

import com.senxinyan.entity.User;
import com.senxinyan.service.UserService;
import com.senxinyan.dto.LoginRequest;
import com.senxinyan.dto.RegisterRequest;
import com.senxinyan.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.Optional;
import java.util.Date;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ApiResponse<?> register(@RequestBody RegisterRequest request) {
        try {
            User user = userService.register(request);
            return ApiResponse.success("注册成功", user);
        } catch (RuntimeException e) {
            return ApiResponse.error(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ApiResponse<?> login(@RequestBody LoginRequest request, HttpSession session) {
        Optional<User> userOptional = userService.login(request);
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            // 将用户信息存储到session中
            session.setAttribute("user", user);
            session.setAttribute("userId", user.getId());
            return ApiResponse.success("登录成功", user);
        } else {
            return ApiResponse.error("用户名或密码错误");
        }
    }

    @PostMapping("/logout")
    public ApiResponse<?> logout(HttpSession session) {
        session.invalidate();
        return ApiResponse.success("退出登录成功");
    }

    @GetMapping("/current")
    public ApiResponse<?> getCurrentUser(HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user != null) {
            return ApiResponse.success("获取当前用户成功", user);
        } else {
            return ApiResponse.error("用户未登录");
        }
    }

    @GetMapping("/check-username")
    public ApiResponse<?> checkUsername(@RequestParam String username) {
        boolean exists = userService.existsByUsername(username);
        return ApiResponse.success("检查完成", !exists);
    }

    @GetMapping("/check-email")
    public ApiResponse<?> checkEmail(@RequestParam String email) {
        boolean exists = userService.existsByEmail(email);
        return ApiResponse.success("检查完成", !exists);
    }

    @GetMapping("/check-studentId")
    public ApiResponse<?> checkStudentId(@RequestParam String studentId) {
        boolean exists = userService.existsByStudentId(studentId);
        return ApiResponse.success("检查完成", !exists);
    }
    
    @PutMapping("/update")
    public ApiResponse<?> updateUser(@RequestBody User updateData, HttpSession session) {
        User currentUser = (User) session.getAttribute("user");
        if (currentUser == null) {
            return ApiResponse.error("用户未登录");
        }
        
        try {
            // 只允许更新部分字段
            if (updateData.getEmail() != null) {
                // 检查邮箱是否已被其他用户使用
                if (userService.existsByEmail(updateData.getEmail()) && 
                    !currentUser.getEmail().equals(updateData.getEmail())) {
                    return ApiResponse.error("该邮箱已被使用");
                }
                currentUser.setEmail(updateData.getEmail());
            }
            
            // 更新修改时间
            currentUser.setUpdatedAt(new Date());
            
            // 保存更新
            User updatedUser = userService.update(currentUser);
            
            // 更新session中的用户信息
            session.setAttribute("user", updatedUser);
            
            return ApiResponse.success("更新成功", updatedUser);
        } catch (Exception e) {
            return ApiResponse.error("更新失败: " + e.getMessage());
        }
    }
    
    @PostMapping("/change-password")
    public ApiResponse<?> changePassword(@RequestBody PasswordChangeRequest request, HttpSession session) {
        User currentUser = (User) session.getAttribute("user");
        if (currentUser == null) {
            return ApiResponse.error("用户未登录");
        }
        
        try {
            // 验证当前密码
            LoginRequest loginRequest = new LoginRequest();
            loginRequest.setUsername(currentUser.getUsername());
            loginRequest.setPassword(request.getCurrentPassword());
            
            Optional<User> userOptional = userService.login(loginRequest);
            if (!userOptional.isPresent()) {
                return ApiResponse.error("当前密码错误");
            }
            
            // 更新密码
            currentUser.setPassword(userService.encodePassword(request.getNewPassword()));
            currentUser.setUpdatedAt(new Date());
            
            // 保存更新
            User updatedUser = userService.update(currentUser);
            
            // 更新session中的用户信息
            session.setAttribute("user", updatedUser);
            
            return ApiResponse.success("密码修改成功", updatedUser);
        } catch (Exception e) {
            return ApiResponse.error("修改密码失败: " + e.getMessage());
        }
    }
    
    // 内部类，用于接收密码修改请求
    static class PasswordChangeRequest {
        private String currentPassword;
        private String newPassword;
        
        public String getCurrentPassword() {
            return currentPassword;
        }
        
        public void setCurrentPassword(String currentPassword) {
            this.currentPassword = currentPassword;
        }
        
        public String getNewPassword() {
            return newPassword;
        }
        
        public void setNewPassword(String newPassword) {
            this.newPassword = newPassword;
        }
    }
}