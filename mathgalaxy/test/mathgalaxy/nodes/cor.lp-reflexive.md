# L^p 自反　`cor.lp-reflexive`
$1 < p < \infty$ 时 $L^p \cong (L^p)^{**}$
layer 41 · 推论 · L^p 空间 · 实变函数+数学分析
[在星图里打开](../#n=cor.lp-reflexive)　·　[节点索引](../index.md)

设 $1<p<\infty$。对任意测度空间，自然求值映射
$$J:L^p\longrightarrow(L^p)^{**},\qquad J(f)(\varphi)=\varphi(f)$$
是满的线性等距同构。因而 $L^p$ 是自反 Banach 空间。

## 为什么成立（入边，证明在 proofs/）
- [`thm.riesz-representation-lp`](../nodes/thm.riesz-representation-lp.md) Riesz 表示定理（Lᵖ 空间） + [`thm.riesz-perfect-pairing`](../nodes/thm.riesz-perfect-pairing.md) Riesz 表示定理（完美配对）：积分配对的两侧表示与自然求值映射　[proofs/imp.lp-reflexive.md](../proofs/imp.lp-reflexive.md)

refs: Folland, Real Analysis, 2nd ed., §6.2, Corollary 6.16, p. 191

- …另有入边，续页见 [第 2 页](./cor.lp-reflexive.2.md)

## 说明
自反性要求自然求值映射满射。端点在单位区间上的反例见 `ex.linf-dual-strict`。

引用：`cor.lp-reflexive`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
