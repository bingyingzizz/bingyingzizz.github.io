# 把每条非空纤维写成核的平移
`imp.discrete-hom-open-kernel` · 推出 · strong 边 · 根 `../`

`def.topological-group` 拓扑群 + `prop.topological-group-translations` 拓扑群的平移是同胚 + `def.continuous-map` 连续映射 + `def.group-kernel` 群同态的核 → `prop.discrete-hom-open-kernel` 到离散群的连续同态判据

$D$ 的单点集开，故 $f$ 连续时，$\ker f=f^{-1}(\{e\})$ 开。

反过来，设 $\ker f$ 开。对 $d\in D$，纤维 $f^{-1}(\{d\})$ 或为空，或含某个 $g$，此时它等于陪集 $g\ker f$，即 $\ker f$ 在左平移 $L_g$ 下的像。由 `prop.topological-group-translations`，$L_g$ 是同胚，所以每条纤维都开。$D$ 的任意子集的原像是若干条纤维之并，因而也开，故 $f$ 连续。∎
