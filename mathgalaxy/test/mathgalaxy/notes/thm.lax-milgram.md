# Lax–Milgram 定理　`thm.lax-milgram`　·　说明
根 `../`

**内积与表示算子。** 内积对第一变量线性，所以固定 $y$ 时，$Ay$ 是连续线性泛函 $x\mapsto L(x,y)$ 的 Riesz 代表向量。若改用第一变量共轭线性的约定，同时对内积和 $L$ 取共轭，表示算子 $A$ 不变。取 $L(x,y)=\langle x,y\rangle$ 时，$A=I$。

**变分方程中的未知量。** 在复空间中，测试向量放在哪一侧决定了右端泛函的线性类型。

- 对 $L(u,v)=F(v)$，$F$ 应共轭线性。若 $F(v)=\langle z,v\rangle$，则 $\langle u,Av\rangle=\langle A^*u,v\rangle$，应解 $A^*u=z$。
- 对 $L(v,u)=F(v)$，$F$ 应线性。若 $F(v)=\langle v,z\rangle$，则应解 $Au=z$。

**强制性的约定。** 这里把 (3) 称为强制性。有些文献要求 $\operatorname{Re} L(x,x)\ge\delta\|x\|^2$。例如 $L(x,y)=-\langle x,y\rangle$ 在非零空间上满足 (3)，却不满足这个实部条件。由于 $|\langle y,Ay\rangle|=|\langle Ay,y\rangle|$，(3) 恰好给出 Brezis 命题 11.29 的算子下界假设。
