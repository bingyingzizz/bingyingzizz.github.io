# 用余像到像的典范同构分解微分
`imp.cycle-boundary-sequences` · 推出 · strong 边 · 根 `../`

`def.cycle` 闭链 + `def.boundary` 边缘 + `def.cohomology` 同调 + `prop.image-kernel-cokernel` 像就是余核的核 + `def.acyclic-complex` 零调复形 → `prop.cycle-boundary-sequences` 闭链与边缘的短正合列

由 `def.cycle` 与 `def.boundary` 分别记微分的核与像，再用 `prop.image-kernel-cokernel` 的余像到像同构，$d^n$ 分解为商映射 $K^n\twoheadrightarrow K^n/Z^n\cong B^{n+1}$ 再接像的含入。这给出第一列。由 $d^nd^{n-1}=0$ 以及到 $B^n$ 的箭头满，$d^n$ 在 $B^n$ 上为零。因此 $B^n\hookrightarrow K^n$ 唯一经 $Z^n$ 分解，两者限制微分都为零。按`def.cohomology`取商得到第二列，商为零等价于含入既单又满，因而为同构。按 `def.acyclic-complex`，所有次数的商均为零正是零调。

> 续见 proofs/imp.cycle-boundary-sequences.2.md
