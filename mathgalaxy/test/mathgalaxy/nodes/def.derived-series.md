# 导出列　`def.derived-series`
群的导出列与各阶导出子群
layer 9 · 定义 · 合成列与可解群 · 抽象代数
[在星图里打开](../#n=def.derived-series)　·　[节点索引](../index.md)

相关性质与结果 · [导出列与群同态](./prop.derived-series-functorial.md)

设 $G$ 为群。递推定义

$$G^{(0)}:=G,\qquad G^{(k+1)}:=[G^{(k)},G^{(k)}]\quad(k\ge0).$$

由此得到导出列 $G=G^{(0)}\ge G^{(1)}\ge G^{(2)}\ge\cdots$；$G^{(k)}$ 称为第 $k$ 阶导出子群。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.derived-series.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.derived-series.3.md)

refs: J. S. Milne, Group Theory, v4.01, Ch. 6, p. 92, after Proposition 6.9 and before Proposition 6.10, https://www.jmilne.org/math/CourseNotes/GT.pdf#page=92

## 说明
每一步只在当前子群内取交换子；下中心列则始终把整个 $G$ 放在一个变量里。导出列不要求有限步达到平凡群；子群、同态和正规性的行为见「导出列与群同态」，何时终止见「可解性的导出列判据」。

引用：`def.derived-series`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
