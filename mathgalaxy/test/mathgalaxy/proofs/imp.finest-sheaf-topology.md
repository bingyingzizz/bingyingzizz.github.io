# 局部粘合的唯一性保证传递性
`imp.finest-sheaf-topology` · 推出 · strong 边 · 根 `../`

`def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `lem.yoneda` 米田引理 + `def.sieve` 筛 → `prop.finest-sheaf-topology` 使给定预层族成为层的最细拓扑

极大筛满足条件，这是米田引理。连续两次拉回等于沿复合拉回，故条件对拉回稳定。

设 $S$ 覆盖且对每个 $f\in S$ 都有 $f^*R$ 覆盖。沿任意 $u$ 拉回后，假设仍成立，因为 $g\in u^*S$ 意味着 $ug\in S$。因此只需证明 $F(X)\to\operatorname{Hom}(R,F)$ 双射。

> 续见 proofs/imp.finest-sheaf-topology.2.md
