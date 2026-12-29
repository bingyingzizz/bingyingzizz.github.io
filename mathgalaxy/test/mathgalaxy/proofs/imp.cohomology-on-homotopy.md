# 在核上限制，再对像取商
`imp.cohomology-on-homotopy` · 推出 · strong 边 · 根 `../`

`def.cohomology` 同调 + `def.category-of-complexes` 复形范畴 + `def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `prop.homotopy-ideal` 零伦态射理想 → `prop.cohomology-on-homotopy` 上同调的加法性

**诱导态射。** 按 `def.cohomology`，记 $i_K:Z^nK\to K^n$ 为闭链的含入，$q_K:Z^nK\to H^nK$ 为商映射。按 `def.category-of-complexes`，上链映射满足 $d_Lf=fd_K$，故 $d_L^nf^ni_K=f^{n+1}d_K^ni_K=0$，$f^ni_K$ 经 $i_L$ 唯一分解为 $i_LZ^n(f)$。又由 $f^nd_K^{n-1}=d_L^{n-1}f^{n-1}$ 及 $K^{n-1}\to B^nK$ 满，$Z^n(f)$ 把边缘映入边缘。于是 $q_LZ^n(f)$ 在 $B^nK$ 上为零，唯一分解为 $H^n(f)q_K$。两次分解的唯一性给出对恒等、复合与加法的保持。

> 续见 proofs/imp.cohomology-on-homotopy.2.md
