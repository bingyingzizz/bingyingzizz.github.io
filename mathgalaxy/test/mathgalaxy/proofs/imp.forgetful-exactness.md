# 让群作用下降到集合的余极限
`imp.forgetful-exactness` · 推出 · strong 边 · 根 `../`

`prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `prop.forgetful-preserves-limits` 代数遗忘函子创建极限 + `def.category-of-g-sets` G-集范畴 → `prop.forgetful-exactness` 遗忘函子的正合性

左作用可写成一族满足乘法与单位律的一元运算，所以遗忘保极限。用集合余极限的不交并商构造，在每个分支上保留给定的作用。图中每个箭头都等变，故每个群元素把生成的识别对仍送到识别对，也保持由这些对经自反、对称和传递闭包形成的等价关系，于是作用降到商上。

任意等变余锥诱导的唯一集合映射在各分支上等变，而各分支的像覆盖这个商，所以它等变。这说明遗忘保余极限。阿贝尔群的底集极限同样由 `prop.forgetful-preserves-limits` 给出。但两个零群的余积仍为零群，底集只有一点，而两个单点集的不交并有两点。∎
