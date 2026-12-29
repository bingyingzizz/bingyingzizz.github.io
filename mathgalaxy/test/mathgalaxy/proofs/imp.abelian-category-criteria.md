# 由核和余核的泛性质比较两种分解
`imp.abelian-category-criteria` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.mono` 单态射与满态射 → `prop.abelian-category-criteria` 阿贝尔范畴的判据

**核与正则性。** 按 `def.kernel-cokernel`，若 $k=\ker r$，令 $p=\operatorname{coker}k$。由 $rk=0$ 得 $r$ 经 $p$ 分解，故每个满足 $px=0$ 的 $x$ 都满足 $rx=0$，唯一经 $k$ 分解。结合 $pk=0$ 就有 $k=\ker p$。对偶地，每个余核都是自身核的余核。这给出第 1 条到 `def.abelian-category` 的两条要求，反向直接成立。

**比较态射。** 由核的泛性质有唯一 $g$ 使 $f=ig$。由于 $i$ 单，$g$ 和 $f$ 有相同的核，故存在唯一 $c$ 使 $g=cq$。若第 3 条成立且 $f$ 单，则其核为零，可以取 $q=1_X$，从而 $f=ic$ 本身就是其余核的核。对满态射作对偶论证即得第 2 条。

> 续见 proofs/imp.abelian-category-criteria.2.md
