# 取极大的像理想，逐步分裂秩一因子
`imp.pid-submodule-adapted-basis-2` · 推出 · strong 边 · 根 `../`

`prop.pid-iff-bezout-accp` PID 的 Bézout 与主理想升链刻画 + `def.pid` 主理想整环 → `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基

对 $n$ 归纳。若 $L=0$，取任意基和空整除链，这也处理了 $n=0$。否则至少一个坐标投影在 $L$ 上非零。由 PID 的理想升链条件，在所有线性映射 $f:R^n\to R$ 的像理想 $f(L)$ 中可取极大者 $(c)$，其中 $c\ne0$。取 $y\in L$ 满足 $f(y)=c$。

对任意线性映射 $g:R^n\to R$，令 $(d)=(c,g(y))$，写 $d=uc+vg(y)$。则 $(uf+vg)(L)$ 含有 $d$，因而也含 $(c)$。由极大性知 $(d)=(c)$，即 $c\mid g(y)$。对所有坐标投影使用此结论，得 $y=cz$，消去非零元 $c$ 得 $f(z)=1$。令 $H=\ker f$，则
$$R^n=Rz\oplus H,\qquad L=Rcz\oplus(L\cap H).$$
第二式中，对 $x\in L$ 写 $f(x)=rc$，则 $x-ry\in L\cap H$，而直性由 $f(y)=c\ne0$ 保证。

> 续见 proofs/imp.pid-submodule-adapted-basis-2.2.md
