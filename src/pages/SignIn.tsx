import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore.ts";
import userIcon from "../assets/user-icon.svg";
import passwordIcon from "../assets/password-icon.svg";
import signInLogo from "../assets/sign-in-logo.svg";
import crossIcon from "../assets/cross.svg";
import eyeOffIcon from "../assets/eye-close.svg";
import { theme } from "../theme.ts";

type Errors = {
  username?: string;
  password?: string;
  general?: string;
};

export default function SignInPage() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const setAuth = useAuthStore((s) => s.setAuth);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const newErrors: Errors = {};
    if (!username) newErrors.username = "Required";
    if (!password) newErrors.password = "Required";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors({ general: data?.message || "Invalid credentials" });
        return;
      }

      setAuth(data.accessToken, remember);
      navigate("/products");
    } catch (err) {
      setErrors({ general: "Network error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        backgroundColor: "#f6f6f6",
      }}
    >
      <Paper
        sx={{
          p: "4px",
          borderRadius: "40px",
          borderColor: "#ededed",
          boxShadow: "0px 24px 32px rgba(0, 0, 0, 0.04)",
          background: "white",
        }}
      >
        <div
          style={{
            padding: "1px",
            paddingBottom: "0px",
            borderRadius: "36px",
            background: "white linear-gradient(to bottom, rgba(237, 237, 237, 1) 20%, rgba(237, 237, 237, 0) 100%)",
            backgroundClip: "padding-box, border-box",
          }}
        >
          <Paper
            sx={{
              px: 8,
              py: 4,
              display: "flex",
              flexDirection: "column",
              borderRadius: "34px",
              background: "white linear-gradient(to bottom, rgba(35, 35, 35, 0.03) 0%, rgba(35, 35, 35, 0) 50%)",
              // boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
              boxShadow: "none",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <div
                style={{
                  padding: "1px",
                  paddingBottom: "1px",
                  borderRadius: "50%",
                  background:
                    "white linear-gradient(to bottom, rgba(237, 237, 237, 0.7) 0%, rgba(237, 237, 237, 0) 70%)",
                  backgroundClip: "padding-box, border-box",
                  boxShadow: "0px 0px 0px 2px white, 0px 12px 8px rgba(0, 0, 0, 0.03)",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    background: "white linear-gradient(to bottom, rgba(35, 35, 35, 0.06) 0%, rgba(35, 35, 35, 0) 50%)",
                  }}
                >
                  <img src={signInLogo} alt="Logo" />
                </Box>
              </div>
            </Box>
            <Typography
              variant="h2"
              sx={{
                fontSize: "40px",
                fontWeight: 600,
                mt: "30px",
                mb: "12px",
                color: "#232323",
              }}
            >
              Добро пожаловать!
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                fontSize: "18px",
                mb: "12px",
                color: "transparent",
                background: "linear-gradient(to bottom, #bababa 0%, #cacaca 60%)",
                backgroundClip: "text",
              }}
            >
              Пожалуйста, авторизуйтесь
            </Typography>

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Box sx={{ my: 2 }}>
                <Typography variant="body1" sx={{ display: "flex", justifyContent: "flex-start", fontSize: "18px" }}>
                  Логин
                </Typography>
                <TextField
                  name="username"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.username}
                  helperText={errors.username}
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  sx={{
                    mt: 1,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <img src={userIcon} alt="User" />
                      </InputAdornment>
                    ),
                    endAdornment: username && (
                      <InputAdornment position="end">
                        <img
                          src={crossIcon}
                          alt="Remove text"
                          style={{ cursor: "pointer" }}
                          onClick={() => setUsername("")}
                        />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              <Box sx={{ mb: 1 }}>
                <Typography variant="body1" sx={{ display: "flex", justifyContent: "flex-start", fontSize: "18px" }}>
                  Пароль
                </Typography>
                <TextField
                  name="password"
                  type={isPasswordVisible ? "text" : "password"}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.password}
                  helperText={errors.password}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <img src={passwordIcon} alt="User" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <img
                          src={eyeOffIcon}
                          alt="Toggle visibility"
                          style={{ cursor: "pointer" }}
                          onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    mt: 1,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                    },
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 1 }}>
                <FormControlLabel
                  control={
                    <Checkbox name="remember" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                  }
                  label="Запомнить данные"
                  sx={{ color: "#9C9C9C" }}
                />
              </Box>

              {errors.general && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {errors.general}
                </Typography>
              )}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                sx={{ fontSize: "18px", color: "white", py: "10px", borderRadius: "12px" }}
                disabled={loading}
              >
                {loading ? "Вход..." : "Войти"}
              </Button>
              <Divider
                sx={{
                  mt: 2,
                  "&::before, &::after": {
                    borderWidth: "2px",
                    borderColor: "#EDEDED",
                  },
                }}
              >
                <Typography variant="body2" sx={{ color: "#9C9C9C", px: 1 }}>
                  или
                </Typography>
              </Divider>

              <Box sx={{ display: "flex", justifyContent: "center", mt: 4, gap: "5px" }}>
                <Typography variant="body2" sx={{ color: "#6C6C6C", fontSize: "18px" }}>
                  Нет аккаунта?
                </Typography>
                <Button
                  variant="text"
                  size="small"
                  sx={{
                    minWidth: "auto",
                    padding: 0,
                    lineHeight: 1,
                    color: theme.palette.primary.main,
                    textDecoration: "underline",
                    textDecorationThickness: "1.5px",
                    textUnderlineOffset: "3px",
                    fontSize: "18px",
                    fontWeight: "bold",
                    "&:hover": {
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  Создать
                </Button>
              </Box>
            </Box>
          </Paper>
        </div>
      </Paper>
    </Box>
  );
}
