# 限制辛配对并计算核的维数
`imp.lagrangian-criteria` · 推出 · strong 边 · 根 `../`

`def.lagrangian-subspace` Lagrange 子空间 + `prop.form-complement-dimension` 正交补的维数与二重正交补 + `prop.alternating-sign` 交错性与置换变号 → `prop.lagrangian-criteria` Lagrange 子空间判据

由正交补的维数公式，辛正交补 $W^\omega$ 满足 $\dim W^\omega=2n-\dim W$。

**等号与半维。** 全迷向性等价于 $W\subseteq W^\omega$。若两者相等，维数公式给出 $\dim W=n$。反过来，若全迷向且维数为 $n$，则这个包含关系两端维数相同，故相等。

**极大性。** 每个全迷向子空间都包含在它的辛正交补中，故维数至多为 $n$，达到此维数便不能再严格扩大。反过来，若 $W$ 极大全迷向而存在 $v\in W^\omega\setminus W$，则 $v$ 与 $W$ 在两个方向上的配对都为零，且交错性给出 $\omega(v,v)=0$。双线性保证 $W+Kv$ 仍全迷向，与极大性矛盾。
