# 以去心圆盘上的同伦比较换图和包含
`imp.biholomorphic-orientation` · 推出 · strong 边 · 根 `../`

`def.biholomorphic` 双全纯映射 + `def.topological-orientability` 拓扑可定向性 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 → `lem.biholomorphic-orientation` 双全纯换图保持局部定向

按 `def.biholomorphic`，双全纯映射及其逆均全纯。将源点和像点平移到零。设换图为 $f$，逆为 $g$。将 $f(z)=az+o(|z|)$ 代入 $g(w)=bw+o(|w|)$，由 $g(f(z))=z$ 得 $ba=1$。

**局部切除。** 按拓扑可定向性的定义，要比较换图前后的局部同调。设 $U$ 是复平面中零点的开邻域，$A=\mathbb C\setminus\{0\}$。由 `thm.excision`，包含映射给出
$$H_2(U,U\setminus\{0\})\cong H_2(\mathbb C,A).$$

> 续见 proofs/imp.biholomorphic-orientation.2.md
