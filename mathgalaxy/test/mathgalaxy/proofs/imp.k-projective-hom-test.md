# K-投射的 Hom 检验
`imp.k-projective-hom-test` · 推出 · strong 边 · 根 `../`

`def.k-projective-complex` K-投射复形 + `def.hom-complex` 普通 Hom 复形 + `def.complex-shift` 复形的平移 + `def.homotopy` 同伦 + `def.acyclic-complex` 零调复形 → `prop.k-projective-hom-test` K-投射的 Hom 检验

固定整数 $n$。普通 Hom 复形的 $n$ 次循环满足 $d_A f=(-1)^n f d_P$，即为到平移复形 $A[n]$ 的链映射，因为其微分是 $(-1)^n d_A$。边界 $f=d_A g+(-1)^n g d_P$ 恰对应零伦映射，取同伦 $h=(-1)^n g$ 即得 $f=(-1)^n d_A h+h d_P$，反向取 $g=(-1)^n h$。于是第 $n$ 次上同调就是从 $P$ 到 $A[n]$ 的同伦类群。若 $P$ 为 K-投射复形且 $A$ 零调，各平移仍零调，所以该群对所有 $n$ 为零。反向只需取 $n=0$。
