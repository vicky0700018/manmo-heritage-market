import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BrandMark } from "@/components/Brand";
import { EyeIcon, EyeOffIcon, LockIcon } from "@/components/icons";
import { seo } from "@/data/seo";
import { ADMIN_EMAIL, ADMIN_PASSWORD, useStore } from "@/store/store";

export const Route = createFileRoute("/admin/login")({
  head: () => seo("Admin Login", "Demo admin login."),
  component: Login,
});

function Login() {
  const { login, toast } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !pw) return setErr("Please enter email and password.");
    if (!login(email, pw, remember)) return setErr("Invalid credentials.");
    toast("Welcome back, admin");
    navigate({ to: "/admin/dashboard" });
  };
  return (
    <div className="grid min-h-screen place-items-center bg-forest p-4">
      <form onSubmit={submit} noValidate className="w-full max-w-md rounded-[2rem] bg-card p-8 shadow-lift">
        <BrandMark className="mx-auto h-14 w-14" />
        <h1 className="mt-4 text-center text-3xl">Admin Login</h1>
        <p className="mt-1 text-center text-xs text-muted-foreground">Demo authentication only – not production security.</p>
        <button type="button" onClick={() => { setEmail(ADMIN_EMAIL); setPw(ADMIN_PASSWORD); setErr(""); }} className="btn btn-accent mt-6 w-full">Auto Fill Credentials</button>
        <label htmlFor="al-email" className="mt-5 block text-sm font-medium">Email</label>
        <input id="al-email" type="email" className="field mt-1" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="al-pw" className="mt-4 block text-sm font-medium">Password</label>
        <div className="relative mt-1">
          <input id="al-pw" type={show ? "text" : "password"} className="field pr-12" value={pw} onChange={(e) => setPw(e.target.value)} />
          <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{show ? <EyeOffIcon /> : <EyeIcon />}</button>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-forest" />Remember me</label>
        {err && <p className="mt-3 text-sm text-pickle">{err}</p>}
        <button type="submit" className="btn btn-primary mt-6 w-full"><LockIcon className="h-4 w-4" />Login</button>
      </form>
    </div>
  );
}
