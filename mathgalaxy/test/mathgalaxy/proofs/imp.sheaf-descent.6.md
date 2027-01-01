# 生成筛上的相容族就是等化子
`imp.sheaf-descent` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `def.pretopology` 预拓扑 + `def.sieve` 筛 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 + `def.natural-transformation` 自然变换 → `thm.sheaf-descent` 层的下降条件

再取 $\alpha\in\operatorname{Hom}(R,F)$。由 $S_U$ 上的粘合性，存在 $x\in F(X)$，使 $\alpha$ 与 $x$ 在 $S_U$ 上一致。任取 $g:Y\to X$ 属于 $R$，拉回族 $g^*U=(p_i:Y\times_X X_i\to Y)$ 是覆盖族。因为 $g p_i$ 穿过某个 $f_i$，故 $g p_i\in S_U$，从而
$p_i^*\alpha(g)=\alpha(gp_i)=(gp_i)^*x=p_i^*g^*x.$
对覆盖族 $g^*U$ 使用限制映射的单射性，得 $\alpha(g)=g^*x$。这对每个 $g\in R$ 都成立，故 $\alpha$ 是 $x$ 在整个 $R$ 上的限制；唯一性已由前述单射性保证。

> 续见 proofs/imp.sheaf-descent.7.md
