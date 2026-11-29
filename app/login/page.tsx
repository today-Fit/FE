"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { login } from "@/api/auth";

export default function Login() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    if (!name.trim()) return setError("이름을 입력해주세요");
    if (!password) return setError("비밀번호를 입력해주세요");

    setLoading(true);
    setError(null);

    try {
      await login({ name: name.trim(), password });
      router.push("/guide");
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류가 발생했어요");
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
      <section className="w-full max-w-[488px] rounded-[28px] border border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,#141c2d_0%,#101624_100%)] px-10 pt-14 pb-10 text-white shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <h1 className="m-0 p-[30px] text-center text-[32px] font-bold tracking-[-0.02em]">
          로그인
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
              autoComplete="current-password"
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

          <div className="mx-1 mt-1 mb-2 flex items-center justify-between text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-[#d1d5db]">
              <input
                type="checkbox"
                className="m-0 h-5 w-5 cursor-pointer appearance-none rounded bg-white checked:bg-[#3b82f6] checked:shadow-[inset_0_0_0_2px_#fff]"
              />
              <div>로그인 상태 유지</div>
            </label>
          </div>

          {error && (
            <p role="alert" className="m-0 px-2 text-[13px] text-[#f87171]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-[60px] cursor-pointer rounded-full border-none bg-[#3b82f6] text-[17px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "로그인 중..." : "로그인"}
          </button>
        </form>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-[#9ca3af]">
          <div>아직 회원이 아니신가요?</div>

          <Link
            href="/signup"
            className="inline-flex cursor-pointer items-center gap-0.5 text-sm font-semibold text-[#4f9cf9] no-underline"
          >
            회원가입하기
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