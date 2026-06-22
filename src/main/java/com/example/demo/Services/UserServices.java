package com.example.demo.Services;

import org.springframework.stereotype.Service;

import com.example.demo.Entity.User;
import com.example.demo.Repository.UserRepository;
import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.RegisterRequest;

@Service
public class UserServices {

    private final UserRepository userrepository;

    public UserServices(UserRepository userrepository) {
        this.userrepository = userrepository;
    }

    public User register(RegisterRequest request) {

        User user = new User();
        user.setUsername(request.getUsername());
        user.setFullname(request.getFullname());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        return userrepository.save(user);
    }

    public User login(LoginRequest request) {

        User user = userrepository.findByEmail(request.getEmail());

        if (user != null && user.getPassword().equals(request.getPassword())) {
            return user;
        }

        return null;
    }
}