package com.senxinyan.service;

import com.senxinyan.entity.User;
import com.senxinyan.dto.LoginRequest;
import com.senxinyan.dto.RegisterRequest;
import java.util.Optional;

public interface UserService {
    // 用户注册
    User register(RegisterRequest request);
    
    // 用户登录
    Optional<User> login(LoginRequest request);
    
    // 根据ID查找用户
    Optional<User> findById(Long id);
    
    // 根据用户名查找用户
    Optional<User> findByUsername(String username);
    
    // 更新用户信息
    User update(User user);
    
    // 检查用户名是否已存在
    boolean existsByUsername(String username);
    
    // 检查邮箱是否已存在
    boolean existsByEmail(String email);
    
    // 检查学号是否已存在
    boolean existsByStudentId(String studentId);
    
    // 密码加密
    String encodePassword(String password);
    
    // 密码验证
    boolean verifyPassword(String rawPassword, String encodedPassword);
}