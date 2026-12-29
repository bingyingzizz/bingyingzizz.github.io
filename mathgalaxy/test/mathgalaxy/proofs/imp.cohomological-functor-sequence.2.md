# 双向旋转三角，直接检验可表函子的正合性
`imp.cohomological-functor-sequence` · 推出 · strong 边 · 根 `../`

`def.cohomological-functor` 上同调函子 + `prop.triangle-rotation` 三角的旋转与延拓 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `def.homotopy` 同伦 + `prop.homotopy-ideal` 零伦态射理想 → `prop.cohomological-functor-sequence` 三角的长正合列

**可表函子。** 由 `prop.homotopy-ideal`，零伦态射构成双边理想，故复合在同伦类上仍双线性。固定 $P$ 后，所得可表函子为加法函子。正合性在同构下不变，故按 `def.distinguished-triangle` 只需检验映射锥三角 $X\xrightarrow{f}Y\xrightarrow{i}M(f)\to X[1]$。取 $s^n=\begin{pmatrix}1_{X^n}\\0\end{pmatrix}:X^n\to M(f)^{n-1}$，由锥的微分得 $d_{M(f)}s+sd_X=if$，故复合 $if$ 零伦。反之若 $a:P\to Y$ 满足 $ia=dh+hd$，写 $h=(u,v)$，其中 $u^n:P^n\to X^n$、$v^n:P^n\to Y^{n-1}$。比较分量得 $0=-d_Xu+ud_P$ 与 $a=fu+d_Yv+vd_P$，即 $u$ 是上链映射且 $[a]=[f][u]$。这正是

> 续见 proofs/imp.cohomological-functor-sequence.3.md
