# 显式的收缩同伦与锥的锥
`imp.triangle-rotation` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.distinguished-triangle` 导出三角 + `def.homotopy` 同伦 → `prop.triangle-rotation` 三角的旋转与延拓

**2.（旋转）** 只需处理锥三角。$M(\iota)^{n} = L^{n+1} \oplus K^{n+1} \oplus L^{n}$，
$$d(l', k, l) = (-dl',\ -dk,\ l' + fk + dl).$$
定义 $\varphi : K[1] \to M(\iota)$，$\varphi(k) = (-fk, k, 0)$，与 $\psi : M(\iota) \to K[1]$，$\psi(l', k, l) = k$。直接代入知两者是链映射且 $\psi \varphi = 1$。令 $s(l', k, l) = (l, 0, 0)$，则
$$(ds + sd)(l', k, l) = (-dl,\ 0,\ l) + (l' + fk + dl,\ 0,\ 0) = (l' + fk,\ 0,\ l) = (1 - \varphi\psi)(l', k, l).$$
故 $\varphi$ 是 $\mathbf{K}$ 中的同构。记 $\iota_{2}, \pi_{2}$ 为 $\iota$ 的锥三角的后两个态射。则 $\pi_{2}\varphi = -f[1]$，$\psi \iota_{2} = \pi$，后者给出 $\iota_{2} \simeq \varphi \pi$。所以 $(1, 1, \varphi)$ 是从 

> 续见 proofs/imp.triangle-rotation.3.md
