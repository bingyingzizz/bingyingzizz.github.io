# 由恒等态射取通用子对象，沿分类态射拉回
`imp.q11-terminal-power-classifier` · 推出 · strong 边 · 根 `../`

`def.subobject-classifier` 子对象分类子 + `def.subobject-power` 幂对象 + `def.final-initial` 终对象 / 始对象 + `def.representable` 表示函子 → `prop.terminal-power-classifier` 子对象分类子等价于终对象的幂对象

设 $\Omega$ 表示子对象函子。恒等态射 $1_\Omega$ 对应 $\Omega$ 的一个子对象 $\Omega_0$，由自然性，$h:Z\to\Omega$ 对应的子对象就是 $h^{-1}(\Omega_0)$。态射 $Z\to\Omega_0$ 恰对应使 $h^{-1}(\Omega_0)=Z$ 的 $h$，这样的 $h$ 只有一个，所以 $\Omega_0$ 是终对象。这个子对象记为 $\mathrm{true}:1\to\Omega$，每个子对象都由唯一的分类映射从它拉回得到。 反过来，若有分类子，则把每个分类态射送到通用单态射的拉回，泛性质给出双射，拉回复合给出自然性。由于 $X\times1\cong X$，终对象的`def.subobject-power`正好表示此函子。
