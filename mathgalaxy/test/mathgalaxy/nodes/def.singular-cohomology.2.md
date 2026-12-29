# 奇异上同调　`def.singular-cohomology`　·　续页（第 2 页）
[在星图里打开](../#n=def.singular-cohomology)　·　第 1 页 [nodes/def.singular-cohomology.md](./def.singular-cohomology.md)

## 陈述（续）
设 $X$ 是拓扑空间，$A$ 是阿贝尔群。记 $S_k(X)$ 为连续奇异单形生成的整数链群，$\partial_k$ 为奇异边界。$A$ 系数的**奇异上链群**定义为
$C^k_{\mathrm{sing}}(X;A)=\operatorname{Hom}_{\mathbb Z}(S_k(X),A),\qquad \delta^k c=c\circ\partial_{k+1}.$
由于 $\partial_k\partial_{k+1}=0$，有 $\delta^{k+1}\delta^k=0$，故各次上链群组成上链复形。普通（非约化、绝对）**奇异上同调群**为
$H^k_{\mathrm{sing}}(X;A)=\ker\delta^k/\operatorname{im}\delta^{k-1},\qquad C^{-1}_{\mathrm{sing}}(X;A)=0.$
连续映射 $f:X\to Y$ 在链上诱导 $f_\#:S_\bullet(X)\to S_\bullet(Y)$；预复合 $f^*c=c\circ f_\#$ 与 $\delta$ 相容，故给出反向的上同调映射 $f^*:H^k_{\mathrm{sing}}(Y;A)\to H^k_{\mathrm{sing}}(X;A)$。

> 续见 [nodes/def.singular-cohomology.3.md](./def.singular-cohomology.3.md)
