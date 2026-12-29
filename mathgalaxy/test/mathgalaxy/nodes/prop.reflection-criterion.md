# 反射的判据　`prop.reflection-criterion`
用自然变换判别反射
layer 13 · 命题 · 伴随与反射 · 范畴论
[在星图里打开](../#n=prop.reflection-criterion)　·　[节点索引](../index.md)

所属主题 · [反射子范畴](./def.reflective-subcategory.md)

设 $i:\mathcal D\hookrightarrow\mathcal C$ 是满子范畴的含入函子，$F:\mathcal C\to\mathcal D$。则 $F\dashv i$ 当且仅当存在自然变换 $\eta:1_{\mathcal C}\to iF$，满足 $\eta_{iY}$ 对所有 $Y\in\mathcal D$ 可逆，且 $iF(\eta_X)=\eta_{iF(X)}$ 对所有 $X\in\mathcal C$ 成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.reflection-criterion.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 1.71 (explicit compatibility condition)

## 说明
可逆性给每张 $X\to iY$ 一个候选分解。兼容等式保证从候选分解能恢复原来的态射，并给出分解的唯一性。

引用：`prop.reflection-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
