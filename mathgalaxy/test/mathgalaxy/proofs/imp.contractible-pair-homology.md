# 在对的长正合列中代入全空间的零同调
`imp.contractible-pair-homology` · 推出 · strong 边 · 根 `../`

`thm.long-exact-pair` 对的长正合列 + `prop.reduced-homology-properties` 约化同调的函子性 → `cor.contractible-pair-homology` 可缩空间对的同调

由 `prop.reduced-homology-properties`，$X$ 的约化同调全为零，所以 $H_p(X)=0$ 对 $p\ge1$ 成立，且增广诱导同构 $\bar\varepsilon_X:H_0(X)\cong\mathbb Z$。以下使用 `thm.long-exact-pair`。

当 $p\ge2$ 时，$H_p(X)$ 与 $H_{p-1}(X)$ 都为零，故 $\partial_*:H_p(X,A)\to H_{p-1}(A)$ 是同构，而 $H_{p-1}(A)=\widetilde H_{p-1}(A)$。

当 $p=1$ 时，正合列给出
$$0\to H_1(X,A)\xrightarrow{\partial_*}H_0(A)\xrightarrow{i_*}H_0(X).$$
包含映射保持增广，即 $\bar\varepsilon_Xi_*=\bar\varepsilon_A$。因 $\bar\varepsilon_X$ 单，$\ker i_*=\ker\bar\varepsilon_A=\widetilde H_0(A)$，这正是 $\partial_*$ 的像。

> 续见 proofs/imp.contractible-pair-homology.2.md
