# 任意函子诱导拓扑斯态射　`thm.induced-topos-morphism`　·　续页（第 2 页）
[在星图里打开](../#n=thm.induced-topos-morphism)　·　第 1 页 [nodes/thm.induced-topos-morphism.md](./thm.induced-topos-morphism.md)

## 陈述（续）
设 $g : \mathcal{C} \to \mathcal{C}'$ 是小范畴之间的函子。则预复合

$$\hat{g}^{-1} : \widehat{\mathcal{C}'} \longrightarrow \widehat{\mathcal{C}}, \qquad T' \longmapsto T' \circ g^{\mathrm{op}}$$

**既有一个左伴随 $\hat{g}_{!}$，又有一个右伴随 $\hat{g}_{*}$**。特别地 $\hat{g}^{-1}$ 正合，于是

$$\hat{g} : \widehat{\mathcal{C}} \longrightarrow \widehat{\mathcal{C}'}, \qquad \hat{g}^{*} := \hat{g}^{-1} \ \dashv\ \hat{g}_{*}$$

是拓扑斯的态射。也就是说，**小范畴之间的任意函子都诱导预层范畴之间的态射**，方向与 $g$ 相同。

> 续见 [nodes/thm.induced-topos-morphism.3.md](./thm.induced-topos-morphism.3.md)
