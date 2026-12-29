# 有限测度下的 Lᵖ 包含关系　`prop.lp-inclusion-finite`
$\mu(X) < \infty$ 且 $0<p<q\le\infty$ 时 $L^p(\mu) \supseteq L^q(\mu)$
layer 38 · 命题 · L^p 空间 · 实变函数+数学分析
[在星图里打开](../#n=prop.lp-inclusion-finite)　·　[节点索引](../index.md)

所属主题 · [L^p 空间与（拟）范数](./def.lp-norm.md)

设 $(X,\mathcal M,\mu)$ 是有限测度空间，即 $\mu(X) < \infty$，且 $0 < p < q \le \infty$。以下各空间均取该测度空间。则

$$L^q(\mu) \subseteq L^p(\mu), \qquad \|f\|_p \le \|f\|_q \, \mu(X)^{\,(1/p) - (1/q)}$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.lp-inclusion-finite.2.md)

refs: Folland, Real Analysis, 2nd ed., §6.1, Proposition 6.12, p. 186

## 说明
有限测度空间里，高指数的可积性保证低指数的可积性。比较 `prop.ell-p-inclusion`，在计数测度下包含方向相反。有限指标集同时满足两个条件，这时各指数给出的函数集合相同。

引用：`prop.lp-inclusion-finite`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
