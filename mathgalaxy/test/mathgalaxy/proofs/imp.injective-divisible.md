# 把主理想上的映射延拓到全环，取单位元的像
`imp.injective-divisible` · 推出 · strong 边 · 根 `../`

`def.injective-module` 内射模 + `def.divisible-module` 可除模 → `prop.injective-divisible` 内射模可除

设 $a$ 是非零因子，$y\in M$。若 $ra=r'a$，则 $(r-r')a=0$，故 $r=r'$。因此主理想 $(a)$ 中的元素唯一地写成 $ra$，令 $h(ra)=ry$ 便得到良定义的 $R$-线性映射 $h:(a)\to M$。

由内射性，$h$ 沿含入 $(a)\hookrightarrow R$ 延拓为 $g:R\to M$。令 $x=g(1)$，则 $ax=g(a)=h(a)=y$。所以乘 $a$ 是满射，$M$ 是可除模。∎
