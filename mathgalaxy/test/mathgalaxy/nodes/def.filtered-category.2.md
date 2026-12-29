# 滤过范畴　`def.filtered-category`　·　续页（第 2 页）
[在星图里打开](../#n=def.filtered-category)　·　第 1 页 [nodes/def.filtered-category.md](./def.filtered-category.md)

## 陈述（续）
范畴 $I$ 叫**滤过的**（filtered），如果：

1. **非空**：$I$ 至少有一个对象；
2. **上界**：对任意 $i, j \in I$，存在 $k \in I$ 与态射 $i \to k$、$j \to k$；
3. **余等化**：对任意平行的 $u, v : i \rightrightarrows j$，存在 $w : j \to k$ 使 $w \circ u = w \circ v$。

等价地，$I$ 中每个有限图都有余锥，见 `prop.filtered-finite-cocones`。沿滤过范畴取的余极限叫**滤过余极限**。

> 续见 [nodes/def.filtered-category.3.md](./def.filtered-category.3.md)
