# 正合列给出导出三角　`prop.exact-to-triangle`
复形的短正合列 $\implies$ 导出三角
layer 27 · 命题 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=prop.exact-to-triangle)　·　[节点索引](../index.md)

设 $\mathcal A$ 是阿贝尔范畴。若 $0 \to K^{\bullet} \xrightarrow{\;f\;} L^{\bullet} \xrightarrow{\;g\;} M^{\bullet} \to 0$ 是复形的**短正合列**，则在 $D(\mathcal{A})$ 里存在**导出三角**

$$K^{\bullet} \xrightarrow{\;f\;} L^{\bullet} \xrightarrow{\;g\;} M^{\bullet} \longrightarrow K^{\bullet}[1].$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.exact-to-triangle.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.exact-to-triangle.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Proposition 7.2.4, p. 129

## 说明
第三支箭头是锥三角中的投影与比较同构的逆的复合。一般短正合列未必逐项分裂，因此比较映射在同伦范畴中未必可逆；进入导出范畴后，它作为拟同构有逆。应用于导出函子见 `thm.derived-long-exact`。

引用：`prop.exact-to-triangle`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
