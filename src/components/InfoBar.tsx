import { INFO_BAR_ITEMS } from '../data/navigation';

export function InfoBar() {
  return (
    <div className="info">
      <div className="w">
        {INFO_BAR_ITEMS.map((item) => (
          <div key={item.title}>
            <b>{item.title}</b>
            {item.subtitle}
          </div>
        ))}
      </div>
    </div>
  );
}
