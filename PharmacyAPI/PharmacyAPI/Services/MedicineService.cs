using System.Text.Json;
using PharmacyAPI.Models;

namespace PharmacyAPI.Services
{
    public class MedicineService
    {
        private readonly string filePath = "data.json";

        public List<Medicine> GetAll()
        {
            if (!File.Exists(filePath)) return new List<Medicine>();

            var json = File.ReadAllText(filePath);
            return JsonSerializer.Deserialize<List<Medicine>>(json) ?? new List<Medicine>();
        }

        public void Add(Medicine medicine)
        {
            var medicines = GetAll();
            medicine.Id = medicines.Count + 1;
            medicines.Add(medicine);

            var json = JsonSerializer.Serialize(medicines, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(filePath, json);
        }
    }
}