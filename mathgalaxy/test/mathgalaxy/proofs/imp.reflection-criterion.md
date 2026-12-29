# 写出相互逆的伴随映射
`imp.reflection-criterion` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `prop.adjoint-full-faithful` 全忠实与单位 + `prop.adjunction-triangles` 单位、余单位与三角等式 → `prop.reflection-criterion` 反射的判据

若 $F\dashv i$，因 $i$ 全忠实，余单位 $\varepsilon$ 是同构。由 `prop.adjunction-triangles` 的两个等式，$\eta_{iY}$ 为 $i\varepsilon_Y$ 的逆。又 $F(\eta_X)$ 为 $\varepsilon_{FX}$ 的逆，因此 $iF(\eta_X)=\eta_{iFX}$。

反过来，将 $u:FX\to Y$ 送到 $i(u)\eta_X$。给定 $g:X\to iY$，利用全忠实性唯一取 $u$ 使 $i(u)=\eta_{iY}^{-1}iF(g)$。自然性给出 $i(u)\eta_X=g$。若从 $u$ 出发，逆向公式给出 $\eta_{iY}^{-1}iF(iu)iF(\eta_X)=\eta_{iY}^{-1}iF(iu)\eta_{iFX}=i(u)$。两构造对源和目标都自然，故给出伴随。∎
