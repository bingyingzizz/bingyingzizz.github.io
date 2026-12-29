# 张量积的函子性质　`prop.tensor-functor-properties`　·　续页（第 3 页）
[在星图里打开](../#n=prop.tensor-functor-properties)　·　第 1 页 [nodes/prop.tensor-functor-properties.md](./prop.tensor-functor-properties.md)　·　上一页 [nodes/prop.tensor-functor-properties.2.md](./prop.tensor-functor-properties.2.md)

## 陈述（续）
1. **双函子与逐变量加法性**（见 `prop.tensor-bifunctor`）：对 $f : M \to M_{1}$、$g : N \to N_{1}$，有 $f \otimes g$；固定一个变元时是加法函子。
2. **与直和交换**（见 `prop.tensor-preserves-direct-sums`）：$(\bigoplus_{i} M_{i}) \otimes_{R} N \cong \bigoplus_{i} (M_{i} \otimes_{R} N)$，$M \otimes_{R} (\bigoplus_{j} N_{j}) \cong \bigoplus_{j} (M \otimes_{R} N_{j})$，且同构自然。
3. **单位**（见 `prop.tensor-unit`；把 $R$ 取为正则双模）：$R \otimes_{R} N \cong N$（$r \otimes n \mapsto r n$），以及右模同构 $M\otimes_R R\cong M$（$m\otimes r\mapsto mr$）；一般地 $R^{(I)} \otimes_{R} N \cong N^{(I)}$

> 续见 [nodes/prop.tensor-functor-properties.4.md](./prop.tensor-functor-properties.4.md)
