package br.edu.ifsp.pep.auth.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifsp.pep.auth.domain.user.AuthenticationDTO;
import br.edu.ifsp.pep.auth.domain.user.LoginResponseDTO;
import br.edu.ifsp.pep.auth.domain.user.RegisterDTO;
import br.edu.ifsp.pep.auth.domain.user.User;
import br.edu.ifsp.pep.auth.repository.UserRepository;
import br.edu.ifsp.pep.auth.security.TokenService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthenticationController {

    // @Autowired
    // private UserRepository userRepository;

    // @Autowired
    // private TokenService tokenService;

    // @Autowired
    // private AuthenticationManager authenticationManager;
    private final UserRepository userRepository;

    private final TokenService tokenService;

    private final AuthenticationManager authenticationManager;

    AuthenticationController(UserRepository userRepository, TokenService tokenService, AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.tokenService = tokenService;
        this.authenticationManager = authenticationManager;
    }


    @PostMapping("/login")
    public ResponseEntity login(@RequestBody @Valid AuthenticationDTO data) {
        System.out.println("login");
        var usernamePassword = new UsernamePasswordAuthenticationToken(data.login(), data.password());
        var auth = this.authenticationManager.authenticate(usernamePassword);

        var user = (User) auth.getPrincipal();
        var token = this.tokenService.generateToken(user);

        return ResponseEntity.ok(new LoginResponseDTO(token, user.getLogin(), user.getRole()));
    }

    @PostMapping("/register")
    public ResponseEntity register(@RequestBody @Valid RegisterDTO data) {
        System.out.println("Register");
        System.out.println(data.login());
        if (this.userRepository.findByLogin(data.login()) != null) {
            return ResponseEntity.badRequest().build();
        }

        String encryptedPassword = new BCryptPasswordEncoder().encode(data.password());
        User user = new User(data.login(), encryptedPassword, data.role());
        System.out.println(user.getPassword());
        System.out.println(encryptedPassword);

        this.userRepository.save(user);

        return ResponseEntity.ok(user);
    }
}
