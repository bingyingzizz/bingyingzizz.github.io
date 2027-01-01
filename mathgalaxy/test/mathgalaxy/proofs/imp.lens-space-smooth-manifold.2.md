# 透镜空间是光滑三维流形
`imp.lens-space-smooth-manifold` · 推出 · strong 边 · 根 `../`

`def.lens-space` 透镜空间 + `lem.free-proper-quotient-manifold` 有限群自由光滑作用的商流形 + `thm.regular-level-set` 正则水平集定理 → `prop.lens-space-smooth-manifold` 透镜空间的光滑结构

$\Gamma=\mathbb{Z}/p$ 以 $(z_{1},z_{2})\mapsto(\zeta z_{1},\zeta^{q}z_{2})$ 光滑作用。记 $\zeta=e^{2\pi i/p}$，群的非单位元是 $g_{k}(z_{1},z_{2})=(\zeta^{k}z_{1},\zeta^{kq}z_{2})$，$0<k<p$。$\gcd(p,q)=1$ 时作用自由：设 $g_{k}$ 有不动点 $(z_{1},z_{2})$，则 $(\zeta^{k}-1)z_{1}=0$ 且 $(\zeta^{kq}-1)z_{2}=0$。若 $z_{1}\ne0$，则 $\zeta^{k}=1$，即 $p\mid k$，与 $0<k<p$ 矛盾。若 $z_{1}=0$，则 $|z_{2}|=1$，故 $\zeta^{kq}=1$，即 $p\mid kq$；因 $\gcd(p,q)=1$ 得 $p\mid k$，仍矛盾。所以每个非单位元都没有不动点。

> 续见 proofs/imp.lens-space-smooth-manifold.3.md
