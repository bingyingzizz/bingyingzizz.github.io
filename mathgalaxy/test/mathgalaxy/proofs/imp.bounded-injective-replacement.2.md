# 逐次嵌入锥微分的余核，构造下有界内射替代
`imp.bounded-injective-replacement` · 推出 · strong 边 · 根 `../`

`prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `def.enough-injectives` 足够多内射对象 + `def.mapping-cone` 映射锥 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `thm.equivalence-criterion` 等价函子的判据 + `prop.image-kernel-cokernel` 像就是余核的核 → `thm.k-plus-injectives` 下有界内射复形与导出范畴

设 $K^n=0$ 对 $n<m$ 成立。构造 $f:K\to I$，令 $I^n=0$ 对 $n<m$ 成立，记 $C^j=K^{j+1}\oplus I^j$。从 $n=m$ 开始，已知 $D^{n-2}:C^{n-2}\to C^{n-1}$，初始为零映射。将其余核单射到一个内射对象 $I^n$，把所得复合写成 $(f^n,d_I^{n-1}):K^n\oplus I^{n-1}\to I^n$。置
$$D^{n-1}(x,y)=(-d_K^nx,f^nx+d_I^{n-1}y).$$
第一分量因 $d_K^2=0$ 消去前一微分的像，第二分量的核是前一微分的余核的核，由 `prop.image-kernel-cokernel` 恰为该像。因此 $D^{n-1}D^{n-2}=0$ 且在 $C^{n-1}$ 处正合。分块

> 续见 proofs/imp.bounded-injective-replacement.3.md
