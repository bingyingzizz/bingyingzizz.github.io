# 显式的收缩同伦与锥的锥
`imp.triangle-rotation` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.distinguished-triangle` 导出三角 + `def.homotopy` 同伦 → `prop.triangle-rotation` 三角的旋转与延拓

**4.（延拓）** 可设两条三角是 $f_{1}, f_{2}$ 的锥三角。给定 $u : K_{1} \to K_{2}$、$v : L_{1} \to L_{2}$ 使 $v f_{1} = f_{2} u$ 在 $\mathbf{K}$ 中成立，按`def.homotopy`即 $v f_{1} - f_{2} u = d s + s d$。定义
$$w = \begin{pmatrix} u & 0 \\ s & v \end{pmatrix} : M(f_{1}) \to M(f_{2}), \qquad w(k, l) = (uk,\ vl + sk).$$
$d w(k,l) = (-duk,\ f_{2}uk + dvl + dsk)$，$w d(k,l) = (-udk,\ vf_{1}k + vdl - sdk)$，由同伦等式两者相等。又 $w \iota_{1} = \iota_{2} v$、$\pi_{2} w = u[1] \pi_{1}$。故 $(u, v, w)$ 是三角的态射。

> 续见 proofs/imp.triangle-rotation.6.md
