# 由 Radon–Nikodym 链式法则
`imp.rn-inverse` · 推出 · strong 边 · 根 `../`

`def.rn-derivative` Radon–Nikodym 导数 + `prop.rn-chain-rule` Radon–Nikodym 导数的链式法则 → `cor.rn-inverse` 互为绝对连续时导数互逆

由 $\mu \ll \lambda$ 和 $\lambda \ll \mu$，两个测度的零集相同。对三个 $\sigma$ 有限测度用链式法则：若 $\nu\ll\eta\ll\rho$，则 $\frac{d\nu}{d\rho}=\frac{d\nu}{d\eta}\cdot\frac{d\eta}{d\rho}$ 在 $\rho$ 几乎处处成立。

取 $\nu=\rho=\mu$，中间测度取 $\eta=\lambda$，得到
$$\frac{d\mu}{d\lambda}\cdot\frac{d\lambda}{d\mu} = \frac{d\mu}{d\mu} = 1 \quad \text{a.e.},$$
最后一步是因为 $d\mu = 1 \cdot d\mu$，而密度在 a.e. 意义下唯一 ✓。∎
