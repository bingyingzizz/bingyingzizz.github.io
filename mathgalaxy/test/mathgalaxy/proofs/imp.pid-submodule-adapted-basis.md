# 投影归纳给出子模的基，再对包含映射取 Smith 标准形
`imp.pid-submodule-adapted-basis` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `thm.smith-normal-form` Smith 标准形 → `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基

取基识别 $N=R^n$。先归纳证明每个子模自由且有至多 $n$ 个基元。$n=0$ 显然。令 $\pi$ 为末坐标投影，$\pi(L)=(a)$。若 $a=0$，则 $L\subseteq R^{n-1}$，用归纳。否则取 $z\in L$ 使 $\pi(z)=a$；对 $u\in L$，写 $\pi(u)=ra$，则 $u-rz\in L\cap\ker\pi$。而 $rz\in\ker\pi$ 蕴含 $ra=0$，继而 $r=0$。所以 $L=Rz\oplus(L\cap\ker\pi)$，其中 $Rz\cong R$，第二项由归纳自由且秩至多 $n-1$。故 $L$ 有有限基 $z_1,\ldots,z_m$，$m\le n$。

> 续见 proofs/imp.pid-submodule-adapted-basis.2.md
