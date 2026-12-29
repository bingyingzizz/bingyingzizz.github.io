# 从非空性取出零向量，再还原运算
`imp.subspace-criterion` · 推出 · strong 边 · 根 `../`

`def.subspace` 子空间 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 + `def.vector-space` 向量空间 → `prop.subspace-criterion` 子空间判据

由 `prop.vector-scalar-laws`，$(-1)u=-u$ 且 $0_Ku=0_V$。子空间对数乘和加法封闭，因而包含 $cu+v$。反过来，先取 $u\in U$，令 $c=-1,v=u$，得到 $0\in U$。再分别取 $c=1$ 与 $v=0$，得到加法与数乘封闭。

子空间取 $c=-1$ 可作减法。若已知减法与数乘封闭，就可作 $v-(-1)u$，也可取 $u-u=0$，故得到子空间。

> 续见 proofs/imp.subspace-criterion.2.md
