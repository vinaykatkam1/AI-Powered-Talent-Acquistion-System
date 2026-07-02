package com.ai.aquisition.service;

import com.ai.aquisition.dto.AuthRequest;
import com.ai.aquisition.dto.AuthResponse;
import com.ai.aquisition.dto.RegisterRequest;
import com.ai.aquisition.entity.Candidate;
import com.ai.aquisition.entity.Recruiter;
import com.ai.aquisition.entity.User;
import com.ai.aquisition.repository.CandidateRepository;
import com.ai.aquisition.repository.RecruiterRepository;
import com.ai.aquisition.repository.UserRepository;
import com.ai.aquisition.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private CandidateRepository candidateRepository;
    @Autowired
    private RecruiterRepository recruiterRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private UserDetailsService userDetailsService;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(User.Role.valueOf(request.getRole().toUpperCase()));
        user = userRepository.save(user);

        Long candidateId = null;
        if (user.getRole() == User.Role.CANDIDATE) {
            Candidate candidate = new Candidate();
            candidate.setUser(user);
            candidate.setFullName(request.getFullName());
            candidate = candidateRepository.save(candidate);
            candidateId = candidate.getId();
        } else if (user.getRole() == User.Role.ADMIN) {
            Recruiter recruiter = new Recruiter();
            recruiter.setUser(user);
            recruiter.setFullName(request.getFullName());
            recruiterRepository.save(recruiter);
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        return new AuthResponse(token, user.getRole().name(), user.getId(), candidateId);
    }

    public AuthResponse login(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        User user = userRepository.findByEmail(request.getEmail()).orElseThrow(() -> new RuntimeException("User not found"));
        Long candidateId = null;
        if (user.getRole() == User.Role.CANDIDATE) {
            Candidate candidate = candidateRepository.findByUser(user).orElse(null);
            if (candidate != null) {
                candidateId = candidate.getId();
            }
        }

        return new AuthResponse(token, user.getRole().name(), user.getId(), candidateId);
    }
}
