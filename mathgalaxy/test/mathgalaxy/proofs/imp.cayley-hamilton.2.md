# 特征多项式 + 伴随矩阵 $\implies$ Cayley–Hamilton
`imp.cayley-hamilton` · 推出 · strong 边 · 根 `../`

`def.char-poly` 特征多项式 + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `thm.cayley-hamilton` Cayley–Hamilton 定理

每个余子式是至多 $n-1$ 个一次或常数因子的乘积之和，故非零余子式的次数至多为 $n-1$。写 $\operatorname{adj}B=\sum_{j=0}^{n-1}B_jx^j$，令 $B_{-1}=B_n=0$，写 $\chi_A=\sum_{k=0}^n c_kx^k$。比较系数得
$$B_{k-1}-AB_k=c_kI\qquad(0\le k\le n).$$
分别左乘 $A^k$ 再求和，得
$$\chi_A(A)=\sum_{k=0}^n A^k B_{k-1}-\sum_{k=0}^n A^{k+1}B_k=0.$$
两和去掉零端项后只差指标平移。线性映射的复合对应矩阵乘法，加法和数乘也逐项对应，故 $\chi_T(T)$ 的矩阵是 $\chi_A(A)$，原算子也满足特征方程

> 续见 proofs/imp.cayley-hamilton.3.md
