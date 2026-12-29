# 截断后用简单函数逼近
`imp.dense-simple-compact-support` · 推出 · strong 边 · 根 `../`

`thm.simple-approximation` 简单函数逼近 + `thm.dct` 控制收敛定理 + `def.lp-norm` L^p 空间与（拟）范数 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密

给定 $f\in L^p$，选取处处有限的可测代表元。要同时控制两个问题。先用水平集排除函数值很小而测度可能无限的部分，再只在保留的集合上取简单函数。

令 $E_n=\{|f|>1/n\}$。在 $E_n$ 上有 $1\le n^p|f|^p$，所以
$$\mu(E_n)\le n^p\int_{E_n}|f|^p\,\mathrm d\mu\le n^p\|f\|_p^p<\infty.$$

由简单函数逼近定理取 $s_n\to f$ 逐点成立，且 $|s_n|\le |f|$。令 $g_n=s_n\mathbf1_{E_n}$。它仍只有有限多个值，非零集包含于 $E_n$。若 $f(x)\ne0$，则对充分大的 $n$ 有 $x\in E_n$，所以 $g_n(x)=s_n(x)\to f(x)$。若 $f(x)=0$，每个 $g_n(x)$ 都是零。

> 续见 proofs/imp.dense-simple-compact-support.2.md
