# Dirichlet 特征标　`def.dirichlet-character`　·　续页（第 2 页）
[在星图里打开](../#n=def.dirichlet-character)　·　第 1 页 [nodes/def.dirichlet-character.md](./def.dirichlet-character.md)

## 陈述（续）
固定整数 $n\ge1$。记剩余类环的单位群为 $G=(\mathbb Z/n\mathbb Z)^\times$，模 $1$ 时取平凡群。模 $n$ 的 **Dirichlet 特征标**来自 $G$ 的一维复表示（`def.group-representation`）。在一维空间上，每个群元素都按一个非零标量作用，故可将表示写成群同态

$$\rho:G\longrightarrow\mathbb C^\times.$$

一阶矩阵的迹就是这个标量。将对应的群特征标在不可逆的剩余类上补零，就得到整数上的函数

$$\chi(a)=\begin{cases}\rho([a]),&\gcd(a,n)=1,\\0,&\gcd(a,n)>1.\end{cases}$$

平凡表示给出**主特征标** $\chi_0$，它在可逆类上恒为 $1$，在其余类上为零。

> 续见 [nodes/def.dirichlet-character.3.md](./def.dirichlet-character.3.md)
