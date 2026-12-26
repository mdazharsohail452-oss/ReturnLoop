
package com.ReturnLoop.Returnloop.service;

import com.ReturnLoop.Returnloop.dto.RegisterRequest;
import com.ReturnLoop.Returnloop.dto.LoginRequest;
import com.ReturnLoop.Returnloop.dto.AuthResponse;

import com.ReturnLoop.Returnloop.entity.User;
import com.ReturnLoop.Returnloop.enums.UserRole;
import com.ReturnLoop.Returnloop.repository.UserRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
    }

    // CUSTOMER REGISTRATION
    @Transactional
    public AuthResponse register(RegisterRequest request) {

        // Checking duplicate email
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException(
                    "Email already registered"
            );
        }

        //  Create user entity
        User user = new User();

        user.setName(request.name());
        user.setEmail(request.email());

        // Encode password
        user.setPassword(
                passwordEncoder.encode(request.password())
        );

        //  Assigning default role
        user.setRole(UserRole.CUSTOMER);

        //  Saving user
        User savedUser = userRepository.save(user);

        //  Return response
        return new AuthResponse(
                "Registration successful",
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole().name()
        );
    }

    // USER LOGIN
    @Transactional(readOnly = true)
    public AuthResponse login(
            LoginRequest request,
            HttpServletRequest httpRequest,
            HttpServletResponse httpResponse) {

        // 1. Authenticate credentials
        var authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.email(),
                        request.password()
                )
        );

        // 2. Create security context
        var context = SecurityContextHolder.createEmptyContext();

        context.setAuthentication(authentication);

        SecurityContextHolder.setContext(context);

        // 3. Save context in HTTP session
        var securityContextRepository =
                new HttpSessionSecurityContextRepository();

        securityContextRepository.saveContext(
                context,
                httpRequest,
                httpResponse
        );

        // 4. Get user details
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "User not found"
                        )
                );

        // 5. Return response
        return new AuthResponse(
                "Login successful",
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name()
        );
    }
}
