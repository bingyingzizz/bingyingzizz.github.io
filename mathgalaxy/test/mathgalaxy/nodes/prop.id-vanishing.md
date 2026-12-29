# 内射维数与消失　`prop.id-vanishing`
内射维数由扩展群第二变量的消失刻画
layer 31 · 命题 · 消解与维数 · 同调代数
[在星图里打开](../#n=prop.id-vanishing)　·　[节点索引](../index.md)

所属主题 · [内射维数](./def.injective-dimension.md)

设 $R$ 为含幺环，$M$ 为左模，$n\ge0$ 为整数。任取内射消解 $0\to M\to I^0\to I^1\to\cdots$，令 $C^0=M$，递归定义 $C^{j+1}=\operatorname{coker}(C^j\hookrightarrow I^j)$。正合性给出下一步的单射 $C^{j+1}\hookrightarrow I^{j+1}$。以下条件等价：

1. $\operatorname{id}_R M\le n$；
2. 第 $n$ 个余合冲 $C^n$ 内射；
3. 对每个左模 $N$ 与整数 $k>n$，$\operatorname{Ext}^k_R(N,M)=0$；
4. 对每个左模 $N$，$\operatorname{Ext}^{n+1}_R(N,M)=0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.id-vanishing.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.id-vanishing.4.md)

refs: C. A. Weibel, An Introduction to Homological Algebra (1994), Lemma 4.1.8, p. 93（右模；左模换反环）

> 说明见 `notes/prop.id-vanishing.md`

引用：`prop.id-vanishing`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
