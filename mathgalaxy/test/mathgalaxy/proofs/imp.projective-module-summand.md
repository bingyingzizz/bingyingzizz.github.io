# 提升恒等态射和限制自由模上的提升
`imp.projective-module-summand` · 推出 · strong 边 · 根 `../`

`def.projective-object` 投射 / 内射对象 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.projective-module-summand` 投射模的直和项判据

由`thm.mod-enough-projectives`取自由模满射 $q:L\to P$。若 $P$ 投射，沿 $q$ 提升恒等映射即得 $s$。分解 $x=sq(x)+(x-sq(x))$ 的第二项在 $\ker q$ 中，两项所在子模交为零，因为 $qs=1_P$。反之，设有这样的 $q,s$。给定满射 $v:A\to B$ 和 $u:P\to B$，自由模投射，故有 $w:L\to A$ 满足 $vw=uq$。于是 $vws=uqs=u$，即 $ws$ 给出要求的提升。换为反环可得右模情形。
