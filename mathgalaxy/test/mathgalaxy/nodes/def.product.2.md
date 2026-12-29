# 积 / 余积　`def.product`　·　续页（第 2 页）
[在星图里打开](../#n=def.product)　·　第 1 页 [nodes/def.product.md](./def.product.md)

## 陈述（续）
取 $I$ 为**离散范畴**（只有对象，没有非恒等的态射），图 $D : I \to \mathcal{C}$ 就只是一族对象 $(X_i)_{i \in I}$。它的极限叫**积** $\prod_{i} X_i$，余极限叫**余积** $\coprod_{i} X_i$。若积存在，则与各投影复合给出关于 $Y$ 自然的双射

$$\operatorname{Hom}_{\mathcal{C}}\Bigl(Y, \prod_{i} X_i\Bigr) \;\cong\; \prod_{i} \operatorname{Hom}_{\mathcal{C}}(Y, X_i).$$

对偶地，若余积存在，则与各结构态射 $X_i\to\coprod_iX_i$ 复合给出自然双射

$$\operatorname{Hom}_{\mathcal{C}}\Bigl(\coprod_{i} X_i, Y\Bigr) \;\cong\; \prod_{i} \operatorname{Hom}_{\mathcal{C}}(X_i, Y).$$

> 续见 [nodes/def.product.3.md](./def.product.3.md)
