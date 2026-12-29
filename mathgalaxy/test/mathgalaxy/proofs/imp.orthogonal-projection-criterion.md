# 把每个向量分成像分量与核分量
`imp.orthogonal-projection-criterion` · 推出 · strong 边 · 根 `../`

`def.orthogonal-projection` 正交投影 + `def.orthogonal-complement` 正交补 + `prop.idempotent-splitting` 幂等算子与有序直和分解 → `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据

正交分解取线性组合仍是正交分解，由唯一性知取 $U$ 分量是线性的。它在 $U$ 上为恒等，在 $U^\perp$ 上为零，故像、核如述且 $P^2=P$。对 $x,y$ 分别分解，两边内积都等于 $\langle Px,Py\rangle$。

反之，由幂等算子的直和分解，$x=Px+(x-Px)$ 的两项分别属于像和核。若 $Pz=0$，则 $\langle Px,z\rangle=\langle x,Pz\rangle=0$。若 $z$ 与像正交，则 $\langle Pz,Pz\rangle=\langle z,P^2z\rangle=\langle z,Pz\rangle=0$，故 $Pz=0$。因此核恰是像的正交补，所得分解正是定义要求的正交分解。
