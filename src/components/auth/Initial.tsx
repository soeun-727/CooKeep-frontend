import { useNavigate } from "react-router-dom";

import Google from "@/assets/login/Google.svg?react";
import Kakao from "@/assets/login/Kakao.svg?react";
import MainLogo from "@/assets/logos/mainLogo.svg?react";
import chars from "@/assets/onboarding/Frame 781.svg";
import bottomConfetti from "@/assets/signup/initial-confetti-bottom.svg";
import leftConfetti from "@/assets/signup/initial-confetti-left.svg";
import rightConfetti from "@/assets/signup/initial-confetti-right.svg";
import topConfetti from "@/assets/signup/initial-confetti-top.svg";

import "./initial.css";

const CHAR = [chars];
const INFINITE_CHAR = [...CHAR, ...CHAR];

export default function Initial() {
  const navigate = useNavigate();
  const handleKakaoLogin = () => {
    const CLIENT_ID = import.meta.env.VITE_KAKAO_CLIENT_ID;
    const REDIRECT_URI = import.meta.env.VITE_KAKAO_REDIRECT_URI;
    const KAKAO_AUTH_URL = `https://kauth.kakao.com/oauth/authorize?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=code&prompt=consent`;
    window.location.href = KAKAO_AUTH_URL;
  };

  const handleGoogleLogin = () => {
    const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const REDIRECT_URI = `${window.location.origin}/google/callback`;

    const GOOGLE_AUTH_URL =
      `https://accounts.google.com/o/oauth2/v2/auth` +
      `?client_id=${CLIENT_ID}` +
      `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
      `&response_type=code` +
      `&scope=${encodeURIComponent("openid email profile")}` +
      `&access_type=offline` +
      `&prompt=consent`;

    window.location.href = GOOGLE_AUTH_URL;
  };
  return (
    <main className="initial-page bg-background relative isolate flex w-full flex-col items-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src={topConfetti}
          alt=""
          className="initial-confetti-top absolute left-4"
        />
        <img
          src={rightConfetti}
          alt=""
          className="initial-confetti-right absolute right-4"
        />
        <img
          src={leftConfetti}
          alt=""
          className="initial-confetti-left absolute left-[39px]"
        />
        <div className="absolute -bottom-3 left-[22.6px] flex h-[36.422px] w-[32.271px] items-center justify-center">
          <img
            src={bottomConfetti}
            alt=""
            className="max-w-none shrink-0 rotate-[15.98deg]"
          />
        </div>
      </div>
      <div className="initial-brand flex shrink-0 flex-col items-center gap-6 px-4">
        <h1 className="text-gray-80 text-center text-[19.2px] leading-[19.2px] font-semibold">
          <span className="text-green-deep">재료 관리</span>부터,{" "}
          <span className="text-green-deep">요리 기록</span>까지
        </h1>
        <div className="flex flex-col items-center">
          <span className="text-gray-80 text-[12px] leading-[19.2px] font-semibold">
            1인 가구 요리 루틴 플랫폼
          </span>
          <MainLogo
            aria-label="쿠킵"
            role="img"
            className="h-[41px] w-[218px] shrink-0"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="initial-animation flex w-full shrink-0 items-end overflow-hidden"
      >
        <div className="animate-roll-left flex w-max flex-nowrap items-end">
          {INFINITE_CHAR.map((char, index) => (
            <img
              key={index}
              src={char}
              alt=""
              className="mr-8 w-[791.5px] min-w-[791.5px] flex-shrink-0 object-contain"
            />
          ))}
        </div>
      </div>

      <footer className="initial-login relative mt-auto flex w-full shrink-0 flex-col items-center gap-6 px-4">
        <div className="flex w-full flex-col items-center gap-4">
          <div className="flex flex-col items-center gap-3">
            <span className="typo-m flex h-4 items-center text-gray-50">
              SNS 계정으로 로그인하기
            </span>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                aria-label="구글로 로그인"
                onClick={handleGoogleLogin}
              >
                <Google className="h-11 w-11" />
              </button>

              <button
                type="button"
                aria-label="카카오로 로그인"
                onClick={handleKakaoLogin}
              >
                <Kakao className="h-11 w-11" />
              </button>
            </div>
          </div>
          <div className="flex h-4 w-full items-center justify-center gap-[9px]">
            <div className="bg-gray-30 h-px flex-1" />

            <span className="typo-caption text-gray-50">또는</span>

            <div className="bg-gray-30 h-px flex-1" />
          </div>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="typo-m text-gray-50"
          >
            이메일로 로그인하기
          </button>
        </div>
        <button
          type="button"
          onClick={() => navigate("/guest")}
          className="typo-label text-green-deep"
        >
          쿠킵이 처음이신가요? 둘러보기
        </button>
      </footer>
    </main>
  );
}
