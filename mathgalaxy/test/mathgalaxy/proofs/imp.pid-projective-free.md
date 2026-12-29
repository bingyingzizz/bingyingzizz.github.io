# 投射模嵌入自由模，再用 PID 子模自由
`imp.pid-projective-free` · 推出 · strong 边 · 根 `../`

`prop.projective-module-summand` 投射模的直和项判据 + `thm.mod-enough-projectives` 足够多投射对象 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 → `thm.pid-projective-free` PID 上投射即自由

自由模投射，见 `thm.mod-enough-projectives`。反过来设 $P$ 投射。由 `prop.projective-module-summand`，存在自由模 $L$ 与模同态 $s:P\to L$、$q:L\to P$ 使 $qs=1_P$。所以 $s$ 是单射，$P$ 同构于自由模 $L$ 的子模 $s(P)$。由 `thm.pid-free-submodule`，这个子模自由，故 $P$ 自由。零模以空集为基。
