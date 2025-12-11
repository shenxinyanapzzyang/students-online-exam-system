package com.senxinyan.service.impl;

import com.senxinyan.entity.User;
import com.senxinyan.repository.UserRepository;
import com.senxinyan.service.UserService;
import com.senxinyan.dto.LoginRequest;
import com.senxinyan.dto.RegisterRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@org.springframework.transaction.annotation.Transactional
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Override
    public User register(RegisterRequest request) {
        // 验证用户名是否已存在
        if (existsByUsername(request.getUsername())) {
            throw new RuntimeException("用户名已存在");
        }

        // 验证邮箱是否已存在
        if (existsByEmail(request.getEmail())) {
            throw new RuntimeException("邮箱已被注册");
        }

        // 根据角色验证不同的标识符字段
        if (request.getRole() == User.Role.STUDENT) {
            if (existsByStudentId(request.getStudentId())) {
                throw new RuntimeException("学号已被注册");
            }
        } else {
            // 教师角色验证工号
            if (userRepository.existsByTeacherId(request.getTeacherId())) {
                throw new RuntimeException("工号已被注册");
            }
        }

        // 创建新用户
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(encodePassword(request.getPassword()));
        user.setEmail(request.getEmail());
        user.setStudentId(request.getRole() == User.Role.STUDENT ? request.getStudentId() : null);
        user.setTeacherId(request.getRole() == User.Role.TEACHER ? request.getTeacherId() : null);
        user.setRole(request.getRole());

        // 保存用户
        return userRepository.save(user);
    }

    @Override
    public Optional<User> login(LoginRequest request) {
        // 根据用户名查找用户
        Optional<User> userOptional = userRepository.findByUsername(request.getUsername());

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            // 验证密码
            if (verifyPassword(request.getPassword(), user.getPassword())) {
                return Optional.of(user);
            }
        }

        return Optional.empty();
    }

    @Override
    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    @Override
    public User update(User user) {
        return userRepository.save(user);
    }

    @Override
    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    @Override
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public boolean existsByStudentId(String studentId) {
        return userRepository.existsByStudentId(studentId);
    }

    @Override
    public String encodePassword(String password) {
        return passwordEncoder.encode(password);
    }

    @Override
    public boolean verifyPassword(String rawPassword, String encodedPassword) {
        return passwordEncoder.matches(rawPassword, encodedPassword);
    }

    @Override
    public Page<User> findByRole(User.Role role, Pageable pageable) {
        return userRepository.findByRole(role, pageable);
    }

    @Override
    public Page<User> findByRoleAndKeyword(User.Role role, String keyword, Pageable pageable) {
        return userRepository.findByRoleAndUsernameContainingOrRoleAndEmailContainingOrRoleAndStudentIdContainingOrRoleAndTeacherIdContaining(
                role, keyword,
                role, keyword,
                role, keyword,
                role, keyword,
                pageable);
    }

    @Override
    public void deleteById(Long id) {
        userRepository.deleteById(id);
    }
}