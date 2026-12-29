# 用选择函数递归构造链，以 Hartogs 序数限制链长
`imp.hartogs-zorn` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.hartogs` Hartogs 定理 + `thm.recursion-wellorder` 超限递归 → `lem.zorn` Zorn 引理

**③ 超限递归。** 令 $\kappa$ 为 $P$ 的 Hartogs 序数。对每个 $\alpha<\kappa$ 和任意定义域为 $\alpha$ 的函数 $g$，令 $C_g=P\cap\operatorname{ran}(g)$。

若 $S(C_g)$ 非空，令 $G(g)=\varphi(S(C_g))$，否则令 $G(g)=\varphi(P)$。由 `thm.recursion-wellorder`，存在 $p:\kappa\to P$ 满足 $p(\alpha)=G(p\upharpoonright\alpha)$。

当 $S(p[\alpha])$ 非空时，$p(\alpha)$ 严格大于前面每一项。回退值 $\varphi(P)$ 使递归在所有前段都有定义。

> 续见 proofs/imp.hartogs-zorn.3.md
