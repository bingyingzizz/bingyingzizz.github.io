# imp.ck-uniform-metric · implication · reviewed translation

def.ck-space + def.metric-space + def.compact + def.continuous-map + def.uniform-convergence + def.norm ⇒ prop.ck-uniform-metric

Uniform metric on the space of continuous maps

For the empty domain, the distance is zero by convention, and the conclusion holds. Otherwise the triangle inequality gives
$$|d(f(x),g(x))-d(f(y),g(y))|\le d(f(x),f(y))+d(g(x),g(y)),$$
Thus the distance function appearing on the left is continuous. The open sets where its value is less than the positive integer $n$ increase and cover $K$; a finite subcover gives a uniform upper bound. Taking suprema in the pointwise triangle inequality gives the metric triangle inequality. Symmetry is immediate, and zero distance is equivalent to pointwise equality.

> continued in proofs/imp.ck-uniform-metric.en.2.md
