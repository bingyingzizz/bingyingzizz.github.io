# 陈类　`def.chern-class`　·　续页（第 2 页）
[在星图里打开](../#n=def.chern-class)　·　第 1 页 [nodes/def.chern-class.md](./def.chern-class.md)

## 陈述（续）
设 $E\to B$ 是光滑流形上的秩 $k$ 光滑复向量丛。它的**整陈类**为 $c_j(E)\in H^{2j}(B;\mathbb Z)$，总陈类记为 $c(E)=1+c_1(E)+\cdots+c_k(E)$。

这里采用以下公理刻画。存在性引用 Milnor–Stasheff §14 的构造及其自然性，唯一性见 `thm.splitting-principle`。

1. **自然性**：同构的丛有相同的类，且 $c_j(f^*E)=f^*c_j(E)$。
2. **Whitney 乘积公式**：$c(E\oplus E')=c(E)\smile c(E')$。
3. **次数限制**：$c_0(E)=1$，$j>k$ 时 $c_j(E)=0$。
4. **归一化**：$\mathbb{CP}^1$ 取复定向，其上超平面线丛满足 $\langle c_1(\mathcal O(1)),[\mathbb{CP}^1]\rangle=1$。

> 续见 [nodes/def.chern-class.3.md](./def.chern-class.3.md)
