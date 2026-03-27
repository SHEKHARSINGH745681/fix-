// App.js
import React, { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";
import Login from "./components/Login/Login";
import SignUp from "./components/SignUp/SignUp";
import "./components/Login/Login.css";

function App() {
  const [isSignUpView, setIsSignUpView] = useState(false);
  const lottieContainer = useRef(null);

  useEffect(() => {
    const anim = lottie.loadAnimation({
      container: lottieContainer.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "/animations/login.json",
    });

    return () => anim.destroy();
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div className="login-wrapper">
        <div className="container">
          <div className="left">
            <h1>
              Department of School Education <br />
              Uttar Pradesh
            </h1>

            <p>
              Keep learning, keep growing, and keep achieving new heights every day 📚
            </p>

            <div ref={lottieContainer} className="lottie-animation"></div>
          </div>

          {isSignUpView ? (
            <SignUp
              rightOnly
              onSwitchToSignIn={() => setIsSignUpView(false)}
            />
          ) : (
            <Login
              rightOnly
              onSwitchToSignUp={() => setIsSignUpView(true)}
            />
          )}
        </div>
      </div>
      <footer style={{
        position: 'absolute',
        bottom: '10px',
        right: '10px',
        fontSize: '12px',
        color: '#666'
      }}>
        © 2026 SchoolOne. All Rights Reserved Privacy Policy Version 
      </footer>
    </div>
  );
}

export default App;