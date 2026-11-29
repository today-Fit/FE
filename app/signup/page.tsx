"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { signup } from "@/api/auth";

const PASSWORD_RULE = /^(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    if (!name.trim()) return setError("아이디를 입력해주세요.");
    if (!PASSWORD_RULE.test(password)) {
      return setError(
        "비밀번호는 8자 이상이며, 영어 소문자,숫자,특수문자를 모두 포함해야 합니다.",
      );
    }

    setLoading(true);
    setError(null);

    try {
      await signup({ name: name.trim(), password });
      router.push("/login");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputWrap =
    "flex h-14 items-center rounded-full border border-[rgba(255,255,255,0.06)] bg-[#1a2233] px-5";
  const input =
    "min-w-0 w-0 flex-1 border-none bg-transparent text-[15px] text-white outline-none placeholder:text-[#6b7280]";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_50%_0%,#131a2b_0%,#0b0f1a_60%)] p-6 font-[Pretendard,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif]">
      <section className="w-full max-w-[488px] rounded-[28px] border border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,#141c2d_0%,#101624_100%)] px-10 pt-12 pb-9 text-white shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <h1 className="m-0 p-10 text-center text-[32px] font-bold tracking-[-0.02em]">
          회원가입
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className={inputWrap}>
            <span className="mr-3 inline-flex items-center">
              <img
                src="/assets/user.svg"
                alt="유저"
                className="h-[30px] w-[30px] object-contain"
              />
            </span>
            <input
              type="text"
              placeholder="아이디를 입력하세요"
              autoComplete="username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={input}
            />
          </div>

          <div className={inputWrap}>
            <span className="mr-3 inline-flex items-center">
              <img
                src="/assets/lock.svg"
                alt="비밀번호"
                className="h-[30px] w-[30px] object-contain"
              />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="비밀번호를 입력하세요"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
            />
            <button
              type="button"
              aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
              onClick={() => setShowPassword((prev) => !prev)}
              className="inline-flex cursor-pointer items-center justify-center border-none bg-transparent p-1"
            >
              <img
                src={showPassword ? "/assets/eye.svg" : "/assets/eye-off.svg"}
                alt=""
                className="h-5 w-5 object-contain"
              />
            </button>
          </div>

          {error && (
            <p role="alert" className="m-0 px-2 text-[13px] text-[#f97171]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 h-[60px] cursor-pointer rounded-full border-none bg-[#3b82f6] text-[17px] font-bold text-white"
          >
            {loading ? "가입 중" : "회원가입"}
          </button>
        </form>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-[#9ca3af]">
          <span>이미 계정이 있으신가요?</span>
          <Link
            href="/login"
            className="inline-flex cursor-pointer items-center gap-0.5 text-sm font-semibold text-[#4f9cf9] no-underline"
          >
            로그인하기
            <img
              src="/assets/chevron-right.svg"
              alt=""
              className="h-4 w-4 object-contain"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}